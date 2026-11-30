// 힙 & 그리디
class Heap {
    constructor(compare = ((a, b) => a - b)) {
        this.items = [];
        this.compare = compare; // compare(a, b) > 0 이면 a가 위로 올라간다
    }
    
    
    peek() {return this.items[0];}
    
    isEmpty() {return this.items.length === 0;}
    
    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
    }
    
    push(value) {
        this.items.push(value);
        this.siftUp(this.items.length - 1);
    }
    
    pop() {
        if (this.isEmpty()) return undefined;
        
        const top = this.items[0];
        const last = this.items.pop();
        
        
        if (!this.isEmpty()) {
            this.items[0] = last;
            this.siftDown(0);
        }
        
        return top;
    }
    
    siftUp(i) {
        while (i > 0) {
            const parent = (i - 1) >> 1;
            
            if (this.compare(this.items[i], this.items[parent]) <= 0) break;
            
            this.swap(i, parent);
            i = parent;
        }
    }
    
    siftDown(i) {
        
        let n = this.items.length;
        
        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let best = i;
            
            if (left < n && this.compare(this.items[left], this.items[best]) > 0) best = left;
            if (right < n && this.compare(this.items[right], this.items[best]) > 0) best = right;
            
            if (best === i) break;
            
            this.swap(i, best);
            i = best;
        }
    }
    
}

function solution(n, k, enemy) {
    let answer = 0;
    let sum = 0;
    let max = 0; 
    
    const maxHeap = new Heap((a, b) => a - b); // 큰 값이 위로
    
    for (let i=0; i < enemy.length; i++) {
        maxHeap.push(enemy[i]);
        sum += enemy[i];
    
        if (sum > n) {
            if (k === 0) {
                break;
            }
            
            const pop = maxHeap.pop() // 가장 큰 라운드에 무적권 사용
            sum -= pop;
            k--;
        }
        
        answer++

    } 
    
    
    return answer;
}

// 다른 풀이
// class Heap {...}

function solution(n, k, enemy) {
    if (k >= enemy.length) return enemy.length; // 전부 무적권으로 막을 수 있음

    const minHeap = new Heap((a, b) => b - a); // 작은 값이 위로

    for (let i = 0; i < enemy.length; i++) {
        minHeap.push(enemy[i]);

        if (minHeap.items.length > k) {
            n -= minHeap.pop();
            if (n < 0) return i;
        }
    }

    return enemy.length;
}