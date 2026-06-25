export const parseJsonError = (error, jsonString) => {
  const message = error.message || String(error);
  let line = null;
  let col = null;
  let position = null;

  const lineColRegex = /line\s+(\d+)(?:\s*,)?\s+column\s+(\d+)/i;
  const lineColMatch = message.match(lineColRegex);
  
  if (lineColMatch) {
    line = parseInt(lineColMatch[1], 10);
    col = parseInt(lineColMatch[2], 10);
  } else {
    const posRegex = /position\s+(\d+)/i;
    const posMatch = message.match(posRegex);
    if (posMatch) {
      position = parseInt(posMatch[1], 10);
      
      let l = 1;
      let c = 1;
      const len = Math.min(position, jsonString.length);
      for (let i = 0; i < len; i++) {
        if (jsonString[i] === '\n') {
          l++;
          c = 1;
        } else {
          c++;
        }
      }
      line = l;
      col = c;
    }
  }

  if (line === null) {
    const lineColRegex2 = /at\s+line\s+(\d+)\s+column\s+(\d+)/i;
    const match2 = message.match(lineColRegex2);
    if (match2) {
      line = parseInt(match2[1], 10);
      col = parseInt(match2[2], 10);
    }
  }

  if (line === null) {
    line = 1;
    col = 1;
  }

  let cleanMessage = message
    .replace(/\s*at\s+position\s+\d+/i, '')
    .replace(/\s*at\s+line\s+\d+\s+column\s+\d+/i, '')
    .replace(/JSON\.parse:\s*/i, '');
    
  cleanMessage = cleanMessage.charAt(0).toUpperCase() + cleanMessage.slice(1);

  return {
    message: cleanMessage,
    line,
    col,
    position
  };
};

export const validateJson = (jsonString) => {
  if (!jsonString || jsonString.trim() === '') {
    return {
      isValid: false,
      error: {
        message: 'Input JSON is empty.',
        line: 1,
        col: 1,
        position: 0
      }
    };
  }

  try {
    JSON.parse(jsonString);
    return {
      isValid: true,
      error: null
    };
  } catch (err) {
    const errorDetails = parseJsonError(err, jsonString);
    return {
      isValid: false,
      error: errorDetails
    };
  }
};

export const formatJson = (jsonString, spacing = 2) => {
  if (!jsonString || jsonString.trim() === '') {
    return '';
  }
  const parsed = JSON.parse(jsonString);
  const spaceArg = spacing === 'tab' ? '\t' : parseInt(spacing, 10);
  return JSON.stringify(parsed, null, spaceArg);
};

export const minifyJson = (jsonString) => {
  if (!jsonString || jsonString.trim() === '') {
    return '';
  }
  const parsed = JSON.parse(jsonString);
  return JSON.stringify(parsed);
};
