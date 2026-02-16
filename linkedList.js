class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.lastNode = null;
  }

  append(value) {
    const node = new Node(value);

    if (this.head === null) {
      this.head = node;
    } else {
      this.lastNode.nextNode = node;
    }
    this.lastNode = node;
  }

  prepend(value) {
    const node = new Node(value);

    node.nextNode = this.head;
    this.head = node;

    if (!this.lastNode) {
      this.lastNode = node;
    }
  }

  size() {
    let size = 0;
    let currentNode = this.head;

    while (currentNode !== null) {
      currentNode = currentNode.nextNode;
      size += 1;
    }

    return size;
  }

  getHead() {
    if (this.head === null) {
      return undefined;
    }
    return this.head.value;
  }

  tail() {
    if (this.lastNode === null) {
      return undefined;
    }

    return this.lastNode.value;
  }
  
  at(index) {
    let counter = 1;
    let currentNode = this.head;
    while (counter !== index) {
      currentNode = currentNode.nextNode;
      counter++;

      if (currentNode === null) {
        return undefined;
      }
    }

    return currentNode.value;
  }

  pop() {
    const result = this.head.value;

    this.head = this.head.nextNode;

    return result;
  }

  contains(value) {
    let currentNode = this.head;

    while (currentNode.nextNode !== null) {
      currentNode = currentNode.nextNode;

      if (currentNode.value == value) {
        return true;
      }
    }
    return false;
  }

  findIndex(value) {
    let currentNode = this.head;
    let index = 0;

    while (currentNode.nextNode !== null) {
      currentNode = currentNode.nextNode;
      index += 1;

      if (currentNode.value == value) {
        return index;
      }
    }

    return -1;
  }

  toString() {
    let currentNode = this.head;
    let string = "";

    while (currentNode !== null){
      string += `(${currentNode.value}) -> `;
      currentNode = currentNode.nextNode;
    } 

    return string + null;
  }

  insertAt(index, ...values) {
    if (index < 0) throw new RangeError("Index has to be greater than 0.");
    if (index > this.size())
      throw new RangeError(
        `Index can't be greater than the list size. Size = ${this.size()}`,
      );

    if (index === 0) {
      [...values].reverse().forEach((value) => {
        this.prepend(value);
      });
      return;
    }

    if (index > 0) {
      let counter = 0;
      let currentNode = this.head;
      while (counter !== index - 1) {
        currentNode = currentNode.nextNode;
        counter++;
      }
      let finalNode = currentNode.nextNode;
      let previousNewNode = null;

      let lastNewNode = undefined;

      for (let i = values.length - 1; i >= 0; i--) {
        let node = new Node(values[i]);

        if (i === values.length - 1) lastNewNode = node;

        node.nextNode = previousNewNode;
        previousNewNode = node;
      }

      let firstNewNode = previousNewNode;

      currentNode.nextNode = firstNewNode;
      lastNewNode.nextNode = finalNode;
    }
  }

  removeAt(index) {
    if (index < 0) throw new RangeError("Index has to be greater than 0.");
    if (index > this.size())
      throw new RangeError(
        `Index can't be greater than the list size. Size = ${this.size()}`,
      );

    if (index === 0) {
      this.head = this.head.nextNode;
    }

    if (index > 0) {
      let counter = 0;
      let currentNode = this.head;
      while (counter !== index - 1) {
        currentNode = currentNode.nextNode;
        counter++;
      }

      let nextNode = currentNode.nextNode;

      currentNode.nextNode = nextNode.nextNode;
    }
  }
}

export { LinkedList };