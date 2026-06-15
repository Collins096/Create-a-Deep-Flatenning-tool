function steamrollArray(arr) {
    const flattened = [];
  
    function flatten(item) {
      if (Array.isArray(item)) {
        item.forEach(flatten);
      } else {
        flattened.push(item);
      }
    }
  
    flatten(arr);
    return flattened;
  }