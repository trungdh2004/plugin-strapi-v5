const sortByOrder = (obj: any[]) => {
  return obj.sort((a, b) => (a.order > b.order ? 1 : -1));
};

export default sortByOrder;
