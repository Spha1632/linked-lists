import { Node } from "./node.js";

export function LinkedList() {
  let headNode = null;

  function append(value) {
    const newNode = Node(value);

    if (headNode === null) {
      headNode = newNode;
      return;
    }

    let tmp = headNode;

    while (tmp.nextNode !== null) {
      tmp = tmp.nextNode;
    }

    tmp.nextNode = newNode;
  }

  function prepend(value) {
    headNode = Node(value, headNode);
  }

  function size() {
    let tmp = headNode;
    let count = 0;

    while (tmp !== null) {
      count++;
      tmp = tmp.nextNode;
    }

    return count;
  }

  function head() {
    if (headNode === null) {
      return;
    }
    return headNode;
  }

  function tail() {
    if (headNode === null) {
      return;
    }

    let tmp = headNode;

    while (tmp.nextNode !== null) {
      tmp = tmp.nextNode;
    }

    return tmp;
  }

  function at(index) {
    if (index < 0) {
      return null;
    }

    let tmp = headNode;
    let count = 0;

    while (tmp !== null && count !== index) {
      tmp = tmp.nextNode;
      count++;
    }

    if (tmp === null) {
      return;
    }

    return tmp.value;
  }

  function shift() {
    if (headNode === null) {
      return;
    }

    let tmp = headNode;
    headNode = headNode.nextNode;
    return tmp.value;
  }

  function pop() {
    if (headNode === null) {
      return;
    }

    let tmp = headNode;
    let removedNode;

    if (tmp.nextNode === null) {
      headNode = null;
      return;
    }

    while (tmp.nextNode.nextNode !== null) {
      tmp = tmp.nextNode;
    }

    removedNode = tmp.nextNode.value;
    tmp.nextNode = null;
    return removedNode;
  }

  function contains(value) {
    let tmp = headNode;

    while (tmp !== null) {
      if (tmp.value === value) {
        return true;
      }
      tmp = tmp.nextNode;
    }
    return false;
  }

  function findIndex(value) {
    if (headNode === null) {
      return -1;
    }

    let tmp = headNode;
    let index = 0;

    while (tmp !== null) {
      if (tmp.value === value) {
        return index;
      }
      tmp = tmp.nextNode;
      index++;
    }
    return -1;
  }

  function toString() {
    if (headNode === null) {
      return;
    }

    let tmp = headNode;
    let string = "";

    while (tmp !== null) {
      string += `( ${tmp.value} ) -> `;
      tmp = tmp.nextNode;
    }
    string += null;
    return string;
  }

  function insertAt(index, ...values) {
    if (index < 0) return;

    if (index === 0) {
      for (let i = values.length - 1; i >= 0; i--) {
        const newNode = Node(values[i]);
        newNode.nextNode = headNode;
        headNode = newNode;
      }
      return;
    }

    let tmp = headNode;
    let prev = null;
    let count = 0;

    while (tmp !== null && count < index) {
      prev = tmp;
      tmp = tmp.nextNode;
      count++;
    }

    for (const value of values) {
      const newNode = Node(value);
      prev.nextNode = newNode;
      prev = newNode;
    }

    prev.nextNode = tmp;
  }

  return {
    append,
    prepend,
    size,
    head,
    tail,
    at,
    shift,
    pop,
    contains,
    findIndex,
    toString,
    insertAt,
  };
}