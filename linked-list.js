import { Node } from "./node.js";

function LinkedList() {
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

  return {
    append,
    prepend,
    size,
    head,
    tail,
    at,
    shift,
  };
}