import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

console.log(list.at(3));

list.insertAt(2, "leon", "tiger", "panda", "fish");
console.log(list.toString());

list.insertAt(0, "monkey", "cow");
console.log(list.toString());

list.removeAt(0);
console.log(list.toString());

list.removeAt(4);
console.log(list.toString());
