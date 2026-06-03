import Node from "./node-template.js";

export default class LinkedList{
    constructor() {
        this.pointer = null;
    }

    append(...values) {
        let i = this.pointer;
        for (const value of values) {
            if (this.pointer === null) {
                this.pointer = new Node(value);
                i = this.pointer;
                continue;
            }

            while (i.next !== null) {
                i = i.next;
            }

            i.next = new Node(value);
        }

    };

    prepend(value) {
        const newElement = new Node(value, this.pointer);
        this.pointer = newElement;
    };

    size() {
        let length = 0;
        for (let i = this.pointer; i !== null; i = i.next) {
            length++;
        }
        return length;
    }

    head() {
        if (this.isEmpty()) return;
        let i = this.pointer;
        return i;
    }

    tail() {
        if (this.isEmpty()) return;
        let i = this.pointer;
        while(i.next !== null) {
            i = i.next;
        }
        return i;
    }

    at(index) {
        if (this.isEmpty()) return;
        let itemAtIndex;
        let currentListItem = this.pointer;
        for (let i = 0; i !== index; i++) {
            currentListItem = currentListItem.next;
        }
        return currentListItem;
    }

    pop() {
        if (this.isEmpty()) return;
        const firstElement = this.pointer;
        this.pointer = this.pointer.next;
        return firstElement;
    }

    contains(value) {
        if (this.isEmpty()) return false;
        for (let i = this.pointer; i !== null; i = i.next) {
            if (i.data === value) return true;
        }
        return false;
    }

    findIndex(value) {
        if (this.pointer === null) return -1;
        let index = 0;
        for (let i = this.pointer; i !== null; i = i.next) {
            if (i.data === value) return index;
            index++;
        }
        return -1
    }

    toString() {
        let string = "";
        for (let i = this.pointer; i !== null; i = i.next) {
            string += `( ${i.data} ) -> `;
        }
        return string + "null";
    }

    insertAt(index, ...values) {
        if (!(Number.isInteger(index)) || index < 0) {
            throw new Error("non-valid index");
            return;
        }

        // get insert point to index
        let i = 0;
        let insertIndex = index;
        let insertPoint = this.pointer;
        for (const value of values) {
            for (; i < insertIndex - 1; i++) {
                insertPoint = insertPoint.next;
            }
            const newElement = new Node(value, insertPoint.next);
            insertPoint.next = newElement;
            insertIndex++;
        }

    }

    removeAt(index) {
        if (this.isEmpty()) {
            throw new Error("the list is empty");
            return;
        }
        if(!(Number.isInteger(index)) || index < 0) {
            throw new Error("invalid index");
            return;
        }
        if (index === 0) {
            this.pointer = this.pointer.next;
            return;
        }
        let beforeRemovePosition = this.pointer;
        let removePosition = this.pointer;

        // gets element to remove and its preceed element

        for (let i = 0; i < index; i++) {
            removePosition = removePosition.next;
            if (removePosition === null) {
                throw new Error("out of range");
                return;
            }
            if (i === index - 2) beforeRemovePosition = removePosition;
        }
        beforeRemovePosition.next = removePosition.next;
        console.log(beforeRemovePosition, removePosition);
    }

    isEmpty() {
        return this.pointer === null;
    }

    getValuesAsArray() {
        const values = [];
        for (let i = this.pointer; i !== null; i = i.next) {
            values.push(i.data);
        }
        return values
    };

    printValues() {
        console.log(this.getValuesAsArray());
    };
}
