export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];

  let i = collection_1.length - 1; // number desc conunt from back to front
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection_2.length || k < collection_3.length) {
    const hasArray1 = i >= 0;
    const hasArray2 = j < collection_2.length;
    const hasArray3 = k < collection_3.length;

    let pickFrom = 1;
    if (!hasArray1) {
      pickFrom = hasArray2 ? 2 : 3;
    }
    // compare with collection_2 if col2 less than col1 or col3 change pick from to col2
    if (
      hasArray2 &&
      (
        (pickFrom === 1 && collection_2[j] < collection_1[i]) ||
        (pickFrom === 3 && collection_2[j] < collection_3[k])
      )
    ) {
      pickFrom = 2;
    }

    // compare with collection_3 if col3 less than col1 or col2 change pick from to col3
    if (
      hasArray3 &&
      (
        (pickFrom === 1 && collection_3[k] < collection_1[i]) ||
        (pickFrom === 2 && collection_3[k] < collection_2[j])
      )
    ) {
      pickFrom = 3;
    }

    if (pickFrom === 1) {
      result.push(collection_1[i]);
      i -= 1;
    } else if (pickFrom === 2) {
      result.push(collection_2[j]);
      j += 1;
    } else {
      result.push(collection_3[k]);
      k += 1;
    }
  }

  return result;
}