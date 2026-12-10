export const dateSuffix = (dueDay: number) => {
  if (dueDay === 1 || dueDay === 31 || dueDay === 21) {
    return "st";
  } else if (dueDay === 2 || dueDay === 22) {
    return "nd";
  } else if (dueDay === 3 || dueDay === 23) {
    return "rd";
  } else {
    return "th";
  }
};
