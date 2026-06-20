// ============================================================
// CUSTOM HOOK: useLocalStorage
//
// Bu hook, localStorage ile React state'ini senkronize eder.
// Generics kullanarak herhangi bir tip için çalışabilir.
//
// Öğretici Notlar:
// - Generic hook: <T> — herhangi bir veri tipi için çalışır
// - useState'in lazy initializer fonksiyonu (performans için)
// - JSON.parse/stringify ile localStorage uyumluluğu
// - Error handling — storage dolu olabilir
// ============================================================

import { useState, useEffect, useCallback } from "react";

/**
 * Generic useLocalStorage hook
 *
 * @param key - localStorage anahtarı
 * @param initialValue - başlangıç değeri (localStorage boşsa kullanılır)
 * @returns [storedValue, setValue] — useState gibi tuple döner
 */
function useLocalStorage<T>(key: string, initialValue: T) {
  /**
   * useState'e fonksiyon verince "lazy initialization" olur:
   * Bu fonksiyon sadece ilk render'da çalışır — performans avantajı!
   * Normal değer verseydin her render'da çalışırdı.
   */
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Eğer kayıtlı değer varsa parse et, yoksa initialValue kullan
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      // localStorage erişilemez (private mode, quota exceeded) durumunda
      console.warn(`useLocalStorage: "${key}" okunamadı`, error);
      return initialValue;
    }
  });

  /**
   * setValue fonksiyonu — hem state hem localStorage günceller
   * useCallback: fonksiyon referansını memoize eder (gereksiz re-render önler)
   *
   * Parametre tipi: T | ((val: T) => T)
   * useState ile aynı API: ya direkt değer ya da updater fonksiyonu alır
   */
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        // Eğer fonksiyon verilmişse, mevcut değer ile çalıştır
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);

        // localStorage'a JSON formatında kaydet
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.warn(`useLocalStorage: "${key}" yazılamadı`, error);
      }
    },
    [key, storedValue]
  );

  /**
   * Tab/pencere değişikliklerinde senkronize et
   * Birden fazla sekme açıkken veri tutarlılığını sağlar
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue) as T);
        } catch {
          // Parse edilemeyen değer — ignore
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key]);

  return [storedValue, setValue] as const;
  // "as const" — dönüş tipini [T, Dispatch<...>] olarak sabitler
}

export default useLocalStorage;
