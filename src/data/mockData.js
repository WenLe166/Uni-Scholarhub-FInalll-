export const INITIAL_MATERIALS = [];

export const INITIAL_THREADS = [];

export const getThreads = () => {
  const stored = localStorage.getItem('ecoscholar_threads_v1');
  if (!stored) {
    localStorage.setItem('ecoscholar_threads_v1', JSON.stringify(INITIAL_THREADS));
    return INITIAL_THREADS;
  }
  return JSON.parse(stored);
};

export const getMaterials = () => {
  const stored = localStorage.getItem('ecoscholar_db_v2');
  if (!stored) {
    localStorage.setItem('ecoscholar_db_v2', JSON.stringify(INITIAL_MATERIALS));
    return INITIAL_MATERIALS;
  }
  return JSON.parse(stored);
};

export const addMaterial = (material) => {
  const materials = getMaterials();
  const newMaterial = {
    ...material,
    id: Date.now().toString(),
    rating: 0,
    downloads: 0,
    datePublished: new Date().toISOString().split('T')[0],
    university: 'Universiti Tun Hussein Onn Malaysia (UTHM)', // Default for mock
    pages: Math.floor(Math.random() * 50) + 5, // Mock data
    size: (Math.random() * 5 + 0.5).toFixed(1) + ' MB' // Mock data
  };
  materials.unshift(newMaterial);
  localStorage.setItem('ecoscholar_db_v2', JSON.stringify(materials));
  return newMaterial;
};
