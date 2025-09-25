export const localStorageService = {
  setToLocalStorage: (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      throw new Error("Error on setting to local storage");
    }
  },
  getFromLocalStorage: (key: string): string | null => {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? JSON.parse(value) : null;
    } catch (error) {
      throw new Error("Error on get from local storage");
    }
  },
  removeFromLocalStorage: (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      throw new Error("Error on setting to local storage");
    }
  },
};
