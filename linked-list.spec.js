import LinkedList from "./linked-list-template.js";
import Node from "./node-template.js";

describe("append", () => {
    test("append 1 item", () => {
        const linkedList = new LinkedList();
        linkedList.append(2);
        expect(linkedList.getValuesAsArray()).toEqual([2]);
    });

    test("append 5 items", () => {
        const linkedList = new LinkedList();
        linkedList.append(1, 2, 3, 4, 5);
        expect(linkedList.getValuesAsArray()).toEqual([1, 2, 3, 4, 5]);
    });
});

describe("prepend", () => {
    test("prepend 1 item", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        list.prepend(0);
        expect(list.getValuesAsArray()).toEqual([0, 1, 2, 3, 4, 5]);
    });
});

describe("length", () => {
    test("length for empty list", () => {
        const list = new LinkedList();
        expect(list.size()).toBe(0);
    });

    test("list with five elements", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        expect(list.size()).toBe(5);
    });
});

describe("head and tail", () => {
    test("from 0...9 head", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
        expect(list.head()).toMatchObject({data: 0, next: expect.anything()});
    });
    test("0...9 tail", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
        expect(list.tail()).toEqual({data: 9, next: null});
    });
    test("empty list", () => {
        const list = new LinkedList();
        expect(list.tail()).toEqual(undefined);
        expect(list.head()).toEqual(undefined);
    });
});

describe("at(index)",() => {
    test("acess 5 longer list", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        expect(list.at(0)).toMatchObject({data: 1, next: expect.anything()});
        expect(list.at(2)).toMatchObject({data: 3, next: expect.anything()});
    });

    test("acess empty list", () => {
        const list = new LinkedList();
        expect(list.at(0)).toEqual(undefined);
    });
});

describe("pop()", () => {
    test("pop five long list", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        expect(list.pop()).toMatchObject({data: 1, next: expect.anything()});
        expect(list.getValuesAsArray()).toEqual([2, 3, 4, 5]);
    });
});

describe("contains()", () => {
    test("contains 7", () => {
        const list = new LinkedList();
        list.append(0 ,1, 2, 3, 4, 5, 6, 7, 8, 9);
        expect(list.contains(7)).toBeTruthy();
    });

    test("contains -1", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
        expect(list.contains(-1)).not.toBeTruthy();
    });

    test("contains 10", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
        expect(list.contains(10)).not.toBeTruthy();
    });

    test("empty list", () => {
        const list = new LinkedList();
        expect(list.contains(0)).not.toBeTruthy();
        expect(list.contains(1)).not.toBeTruthy();
    });
});

describe("findIndex()", () => {
    const list = new LinkedList();
    list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, null);
    test("find acurate index", () => {
        expect(list.findIndex(0)).toBe(0);
        expect(list.findIndex(1)).toBe(1);
        expect(list.findIndex(7)).toBe(7);
        expect(list.findIndex(null)).toBe(10);
    });

    test("empty list", () => {
        const list = new LinkedList();
        expect(list.findIndex(2)).toBe(-1);
        expect(list.findIndex(undefined)).toBe(-1);

    });
    test("not in list", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 4, 5, 6);

        expect(list.findIndex(3)).toBe(-1);
        expect(list.findIndex(null)).toBe(-1);
        expect(list.findIndex(-1)).toBe(-1);
        expect(list.findIndex(1.5)).toBe(-1);
        });
});

describe("toString()", () => {
    test("correcly convert to string", () => {
        const list = new LinkedList();
        list.append(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, undefined);
        expect(list.toString()).toBe("( 0 ) -> ( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> ( 5 ) -> ( 6 ) -> ( 7 ) -> ( 8 ) -> ( 9 ) -> ( 10 ) -> ( null ) -> ( undefined ) -> null");
    });
});

describe("insertAt()", () => {
    test("insert one element", () => {
        const list = new LinkedList();
        list.append(1, 2, 3);
        list.insertAt(1, 1.2);
        expect(list.getValuesAsArray()).toEqual([1, 1.2, 2, 3]);
    });

    test("insert four elements", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5, 6);
        list.insertAt(4, "a", "b", "c", "d");
        console.log(list.toString());
        expect(list.getValuesAsArray()).toEqual([1, 2, 3, 4, "a", "b", "c", "d", 5, 6]);
    });

    test("insert not valid index", () => {
        const list = new LinkedList();
        list.append(1, 2, 3);
        expect(() => {list.insertAt(1.5, 1, 2, 3)}).toThrow("non-valid index");
        expect(list.getValuesAsArray()).toEqual([1, 2, 3]);
    });
});

describe.only("removeAt()", () => {
    test("remove at first index", () => {
        const list = new LinkedList();
        list.append(1, 2, 3);
        list.removeAt(1);
        expect(list.getValuesAsArray()).toEqual([1, 3]);
    });

    test("remove at fourth index", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5, 6, 7, 8, 9);
        list.removeAt(4);
        expect(list.getValuesAsArray()).toEqual([1, 2, 3, 4, 6, 7, 8, 9])
    });

    test("remove head", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        list.removeAt(0);
        expect(list.getValuesAsArray()).toEqual([2, 3, 4, 5]);
    })

    test("remove tail", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        list.removeAt(4);
        expect(list.getValuesAsArray()).toEqual([1, 2, 3, 4]);
    })

    test("invalid index", () => {
        const list = new LinkedList();
        list.append(1, 2, 3, 4, 5);
        expect(() => {
            list.removeAt(NaN)
        }).toThrow("invalid index");
    });
});
