"use client";

export default function useLocalStorage() {
  function setItem(
    key: string,
    value:
      | string
      | number
      | boolean
      | null
      | object
      | Array<string | number | boolean | object>
  ) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getItem(key: string) {
    const data = localStorage.getItem(key);
    if (data) {
      return JSON.parse(data);
    }
    return null;
  }

  function deleteItem(key: string) {
    localStorage.removeItem(key);
  }
  return { getItem, setItem, deleteItem };
}
