export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const getClassificationColor = (classification: string): string => {
  switch (classification) {
    case 'Nuclear Hot':
      return '#FF5C00';
    case 'Hot':
      return '#FF8833';
    case 'Warm':
      return '#FFA500';
    case 'Cool':
      return '#4A9EFF';
    case 'Cold':
      return '#6B6B6B';
    default:
      return '#6B6B6B';
  }
};

export const getClassificationGrade = (classification: string): string => {
  switch (classification) {
    case 'Nuclear Hot':
      return 'A+';
    case 'Hot':
      return 'B';
    case 'Warm':
      return 'C';
    case 'Cool':
      return 'D';
    case 'Cold':
      return 'F';
    default:
      return 'F';
  }
};

export const getClassificationEmoji = (classification: string): string => {
  switch (classification) {
    case 'Nuclear Hot':
      return '🔥';
    case 'Hot':
      return '⚡';
    case 'Warm':
      return '👍';
    case 'Cool':
      return '😐';
    case 'Cold':
      return '❄️';
    default:
      return '❄️';
  }
};

export const getBudgetTier = (budget: string): string => {
  const budgetMap: Record<string, string> = {
    'under-40k': 'Budget',
    '40k-80k': 'Standard',
    '80k-200k': 'Premium',
    'over-200k': 'Enterprise',
    'not-sure': 'Unsure',
  };
  return budgetMap[budget] || 'Unsure';
};
