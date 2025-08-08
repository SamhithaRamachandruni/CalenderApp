// File export utility
export const exportToJSON = (data, filename = 'data.json') => {
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  
  URL.revokeObjectURL(url);
};

// File import utility
export const importFromJSON = (file, onSuccess, onError) => {
  if (!file) return;

  const reader = new FileReader();
  
  reader.onload = (e) => {
    try {
      const importedData = JSON.parse(e.target.result);
      if (Array.isArray(importedData)) {
        onSuccess(importedData);
      } else {
        onError('Invalid file format. Please upload a valid JSON array.');
      }
    } catch (error) {
      onError('Error parsing JSON file. Please check the file format.');
    }
  };
  
  reader.onerror = () => {
    onError('Error reading file.');
  };
  
  reader.readAsText(file);
};

// Validate event data structure
export const validateEventData = (events) => {
  if (!Array.isArray(events)) return false;
  
  return events.every(event => 
    event &&
    typeof event.title === 'string' &&
    typeof event.date === 'string' &&
    typeof event.startTime === 'string' &&
    typeof event.endTime === 'string'
  );
};