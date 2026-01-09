import { useEffect } from 'react';

const useAutosave = (formData: any) => {
  useEffect(() => {
    const saveData = () => {
      localStorage.setItem('formDraft', JSON.stringify(formData));
    };

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      saveData();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    const intervalId = setInterval(saveData, 5000); // Autosave every 5 seconds

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      clearInterval(intervalId);
    };
  }, [formData]);
};

export default useAutosave;