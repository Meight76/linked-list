export default class Node{
    constructor(data, pointer) {
        const value = data;
        const next = pointer ?? null;
        this.data = value;
        this.next = next;
    }
}
