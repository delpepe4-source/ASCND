
const DATA_URL =
  "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/exercises.json";

const IMAGE_BASE =
  "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/";

const CATALOG_CACHE = "ascnd-exercise-catalog-v1";
const IMAGE_CACHE = "ascnd-exercise-images-v1";

let catalogPromise = null;
let backgroundTask = null;

function imageUrl(path) {
  if (!path || !path.startsWith("images/")) {
    throw new Error("Invalid exercise illustration path.");
  }

  return new URL(path, IMAGE_BASE).href;
}

async function getExerciseCatalog() {
  if (catalogPromise) return catalogPromise;

  catalogPromise = (async () => {
    const cache = await caches.open(CATALOG_CACHE);
    const request = new Request(DATA_URL);

    const cached = await cache.match(request);

    if (cached) {
      return cached.json();
    }

    const response = await fetch(request);

    if (!response.ok) {
      throw new Error("Unable to load the exercise catalog.");
    }

    await cache.put(request, response.clone());

    return response.json();
  })();

  try {
    return await catalogPromise;
  } catch (error) {
    catalogPromise = null;
    throw error;
  }
}

async function loadExerciseImage(path) {
  const url = imageUrl(path);
  const cache = await caches.open(IMAGE_CACHE);

  let response = await cache.match(url);

  if (!response) {
    response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to load exercise illustration.");
    }

    await cache.put(url, response.clone());
  }

  const blob = await response.blob();

  return URL.createObjectURL(blob);
}

async function startBackgroundDownloads(onProgress = () => {}) {
  if (backgroundTask) return backgroundTask;

  backgroundTask = (async () => {
    const catalog = await getExerciseCatalog();
    const cache = await caches.open(IMAGE_CACHE);

    const paths = [
      ...new Set(
        catalog.exercises.flatMap((exercise) =>
          Object.values(exercise.images || {})
        )
      ),
    ];

    let completed = 0;
    let downloaded = 0;
    let failed = 0;

    const report = () => {
      onProgress({
        completed,
        total: paths.length,
        downloaded,
        failed,
      });
    };

    report();

    let nextIndex = 0;

    async function worker() {
      while (nextIndex < paths.length) {
        const path = paths[nextIndex++];
        const url = imageUrl(path);

        try {
          const existing = await cache.match(url);

          if (!existing) {
            const response = await fetch(url);

            if (!response.ok) {
              throw new Error("Image download failed.");
            }

            await cache.put(url, response.clone());
            downloaded++;
          }
        } catch (error) {
          failed++;
        }

        completed++;
        report();
      }
    }

    await Promise.all([
      worker(),
      worker(),
    ]);

    return {
      completed,
      total: paths.length,
      downloaded,
      failed,
    };
  })();

  try {
    return await backgroundTask;
  } finally {
    backgroundTask = null;
  }
}

async function requestPersistentStorage() {
  if (
    navigator.storage &&
    navigator.storage.persist
  ) {
    return navigator.storage.persist();
  }

  return false;
}

export {
  getExerciseCatalog,
  loadExerciseImage,
  startBackgroundDownloads,
  requestPersistentStorage,
};

