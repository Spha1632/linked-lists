import { Node } from "./node.js";

function LinkedList() {
  
  let head = Node();

  function append(value) {
    const newNode = Node(value);
    let tmp = head;
    while (tmp.nextNode != null) {
      tmp = tmp.nextNode
    }
    tmp.nextNode = newNode
  }

  return {append}
}

