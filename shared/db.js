// IndexedDB (offline/local cache) + Free Supabase REST Cloud DB + JSON Export/Import
(function () {
  const DB_NAME = "tcc_exam_db_v1";
  const DB_VERSION = 1;
  const STORE_ATTEMPTS = "attempts";
  const STORE_SETTINGS = "settings";
  const STORE_QUESTIONS = "custom_questions";

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_ATTEMPTS)) {
          const s = db.createObjectStore(STORE_ATTEMPTS, { keyPath: "id" });
          s.createIndex("createdAt", "createdAt", { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
          db.createObjectStore(STORE_SETTINGS, { keyPath: "key" });
        }
        if (!db.objectStoreNames.contains(STORE_QUESTIONS)) {
          db.createObjectStore(STORE_QUESTIONS, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  const DEFAULT_SETTINGS = {
    accessCode: "TOAN2026",
    requireAccessCode:
      window.TCC_CLOUD_CONFIG && typeof window.TCC_CLOUD_CONFIG.requireAccessCode === "boolean"
        ? window.TCC_CLOUD_CONFIG.requireAccessCode
        : true,
    adminPin: "admin123",
    supabaseUrl: (window.TCC_CLOUD_CONFIG && window.TCC_CLOUD_CONFIG.supabaseUrl) || "",
    supabaseAnonKey: (window.TCC_CLOUD_CONFIG && window.TCC_CLOUD_CONFIG.supabaseAnonKey) || ""
  };

  async function getSettings() {
    const db = await openDB();
    const tr = db.transaction(STORE_SETTINGS, "readonly");
    const all = await reqToPromise(tr.objectStore(STORE_SETTINGS).getAll());
    const merged = { ...DEFAULT_SETTINGS };
    for (const item of all) {
      if (item.value !== "" && item.value !== undefined && item.value !== null) {
        merged[item.key] = item.value;
      }
    }
    // Always prefer shared/config.js cloud credentials if local override is blank
    if (!merged.supabaseUrl && window.TCC_CLOUD_CONFIG?.supabaseUrl) {
      merged.supabaseUrl = window.TCC_CLOUD_CONFIG.supabaseUrl;
    }
    if (!merged.supabaseAnonKey && window.TCC_CLOUD_CONFIG?.supabaseAnonKey) {
      merged.supabaseAnonKey = window.TCC_CLOUD_CONFIG.supabaseAnonKey;
    }
    return merged;
  }

  async function saveSetting(key, value) {
    const db = await openDB();
    const tr = db.transaction(STORE_SETTINGS, "readwrite");
    tr.objectStore(STORE_SETTINGS).put({ key, value });
    return new Promise((res, rej) => {
      tr.oncomplete = () => res(true);
      tr.onerror = () => rej(tr.error);
    });
  }

  function isCloudConfigured(settings) {
    return Boolean(settings.supabaseUrl && settings.supabaseAnonKey);
  }

  // Save attempt locally AND push to Supabase (if configured)
  async function saveAttempt(attempt, authHeaders = {}) {
    const db = await openDB();
    const tr = db.transaction(STORE_ATTEMPTS, "readwrite");
    tr.objectStore(STORE_ATTEMPTS).put(attempt);
    await new Promise((res, rej) => {
      tr.oncomplete = () => res(true);
      tr.onerror = () => rej(tr.error);
    });

    const settings = await getSettings();
    let cloudSynced = false;
    let cloudError = null;

    if (isCloudConfigured(settings)) {
      try {
        const baseUrl = settings.supabaseUrl.replace(/\/$/, "");
        const isAdminUpdate = Boolean(authHeaders.adminPin);
        const headers = {
          "Content-Type": "application/json",
          apikey: settings.supabaseAnonKey,
          Authorization: "Bearer " + settings.supabaseAnonKey
        };
        if (authHeaders.accessCode) headers["x-access-code"] = authHeaders.accessCode;
        if (authHeaders.adminPin) headers["x-admin-pin"] = authHeaders.adminPin;

        let resp;
        if (isAdminUpdate) {
          // Upsert when admin saves grading
          headers["Prefer"] = "resolution=merge-duplicates";
          resp = await fetch(baseUrl + "/rest/v1/tcc_attempts", {
            method: "POST",
            headers,
            body: JSON.stringify({
              id: attempt.id,
              student_name: attempt.studentName,
              preset_name: attempt.presetName,
              created_at: attempt.createdAt,
              payload: attempt
            })
          });
        } else {
          // Student insert
          headers["Prefer"] = "return=minimal";
          resp = await fetch(baseUrl + "/rest/v1/tcc_attempts", {
            method: "POST",
            headers,
            body: JSON.stringify({
              id: attempt.id,
              student_name: attempt.studentName,
              preset_name: attempt.presetName,
              created_at: attempt.createdAt,
              payload: attempt
            })
          });
        }

        if (!resp.ok) {
          const txt = await resp.text();
          cloudError = `HTTP ${resp.status}: ${txt}`;
          console.warn("Supabase sync rejected:", cloudError);
        } else {
          cloudSynced = true;
        }
      } catch (err) {
        cloudError = err.message || String(err);
        console.warn("Supabase sync network error:", err);
      }
    }

    return { attempt, cloudSynced, cloudError, cloudConfigured: isCloudConfigured(settings) };
  }

  async function getAllAttempts(adminPin = "") {
    const db = await openDB();
    const tr = db.transaction(STORE_ATTEMPTS, "readonly");
    const local = await reqToPromise(tr.objectStore(STORE_ATTEMPTS).getAll());

    const settings = await getSettings();
    let cloudError = null;
    let cloudConnected = false;

    if (isCloudConfigured(settings)) {
      try {
        const url =
          settings.supabaseUrl.replace(/\/$/, "") +
          "/rest/v1/tcc_attempts?select=payload&order=created_at.desc";
        const headers = {
          apikey: settings.supabaseAnonKey,
          Authorization: "Bearer " + settings.supabaseAnonKey
        };
        if (adminPin) headers["x-admin-pin"] = adminPin;

        const resp = await fetch(url, { headers });
        if (resp.ok) {
          cloudConnected = true;
          const rows = await resp.json();
          const map = new Map();
          for (const a of local) map.set(a.id, a);
          for (const row of rows) {
            if (row.payload && row.payload.id) {
              const existing = map.get(row.payload.id);
              if (!existing || (row.payload.updatedAt || 0) >= (existing.updatedAt || 0)) {
                map.set(row.payload.id, row.payload);
                // Cache locally too
                const cacheTx = db.transaction(STORE_ATTEMPTS, "readwrite");
                cacheTx.objectStore(STORE_ATTEMPTS).put(row.payload);
              }
            }
          }
          return {
            attempts: Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
            cloudConnected,
            cloudError: null
          };
        } else {
          cloudError = `HTTP ${resp.status}`;
        }
      } catch (err) {
        cloudError = err.message || String(err);
      }
    }

    return {
      attempts: local.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
      cloudConnected,
      cloudError
    };
  }

  async function deleteAttempt(id, adminPin = "") {
    const db = await openDB();
    const tr = db.transaction(STORE_ATTEMPTS, "readwrite");
    tr.objectStore(STORE_ATTEMPTS).delete(id);
    await new Promise((res, rej) => {
      tr.oncomplete = () => res(true);
      tr.onerror = () => rej(tr.error);
    });

    const settings = await getSettings();
    if (isCloudConfigured(settings)) {
      try {
        const url =
          settings.supabaseUrl.replace(/\/$/, "") +
          "/rest/v1/tcc_attempts?id=eq." +
          encodeURIComponent(id);
        const headers = {
          apikey: settings.supabaseAnonKey,
          Authorization: "Bearer " + settings.supabaseAnonKey
        };
        if (adminPin) headers["x-admin-pin"] = adminPin;
        await fetch(url, { method: "DELETE", headers });
      } catch (e) {
        console.warn("Supabase delete failed:", e);
      }
    }
    return true;
  }

  async function getCustomQuestions() {
    const db = await openDB();
    const tr = db.transaction(STORE_QUESTIONS, "readonly");
    return reqToPromise(tr.objectStore(STORE_QUESTIONS).getAll());
  }

  async function saveCustomQuestion(q) {
    const db = await openDB();
    const tr = db.transaction(STORE_QUESTIONS, "readwrite");
    tr.objectStore(STORE_QUESTIONS).put(q);
    return new Promise((res, rej) => {
      tr.oncomplete = () => res(true);
      tr.onerror = () => rej(tr.error);
    });
  }

  // Compress mobile camera photos (~120-200KB each) so free 500MB Supabase holds thousands of exams
  function compressImage(file, maxWidth = 1350, quality = 0.76) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve({
            name: file.name || "work.jpg",
            capturedAt: Date.now(),
            dataUrl: canvas.toDataURL("image/jpeg", quality)
          });
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function downloadJson(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  window.TCC_DB = {
    getSettings,
    saveSetting,
    isCloudConfigured,
    saveAttempt,
    getAllAttempts,
    deleteAttempt,
    getCustomQuestions,
    saveCustomQuestion,
    compressImage,
    downloadJson
  };
})();
