// 다익스트라 & 최소/최대 힙

class Heap {
    constructor(compare = (a, b) => a - b) {
        this.items = [];
        this.compare = compare;
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
    
    size() {
        return this.items.length;
    }
    
    peek() {
        return this.items[0];
    }
    
    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
    }
    
    push(value) {
        this.items.push(value);
        this.siftUp(this.items.length - 1);
    }
    
    pop() {
        const top = this.peek();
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
            
            // 부모보다 더 우선순위가 높다면 정렬과정을 종료
            if (this.compare(this.items[i], this.items[parent]) >= 0) break;
            
            this.swap(i, parent);
            i = parent;
        }
    }
    
    siftDown(i) {
        const n = this.items.length;
        
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let best = i; 
            
            if (left < n && this.compare(this.items[left], this.items[best]) < 0) best = left;
            if (right < n && this.compare(this.items[right], this.items[best]) < 0) best = right;
            
            if (best === i) break;
            
            this.swap(i, best);
            i = best;
        }
    }
    
    
}


function solution(N, road, K) {
    var answer = 0;
    
    const graph = Array.from({length: N+1}, () => []);
    for (const [a, b, c] of road) {
        graph[a].push([b, c])
        graph[b].push([a, c])
    }
    
    const dist = Array(N+1).fill(Infinity);
    dist[1] = 0;
    
    const minHeap = new Heap(([cost1], [cost2]) => cost1 - cost2);
    minHeap.push([0, 1]);
    
    
    while (!minHeap.isEmpty()) {
        const [cost, town] = minHeap.pop();

        
        for (const [n, c] of graph[town]) {
            if (cost + c < dist[n]) {
                dist[n] = cost + c;
                minHeap.push([dist[n], n]);
            }
        }
    }
    
    
    for (const d of dist) {
        if (d <= K) answer++;
    }

    return answer;
}

// 다른 풀이
// 플로이드-워셜 (N이 작을 때 더 짧은 풀이)
function solution(N, road, K) {
    const dist = Array.from({ length: N + 1 }, (_, i) =>
        Array.from({ length: N + 1 }, (_, j) => (i === j ? 0 : Infinity))
    );

    for (const [a, b, c] of road) {
        // 같은 두 마을을 잇는 도로가 여러 개일 수 있으니 최솟값만 저장
        dist[a][b] = Math.min(dist[a][b], c);
        dist[b][a] = Math.min(dist[b][a], c);
    }

    for (let k = 1; k <= N; k++) {
        for (let i = 1; i <= N; i++) {
            for (let j = 1; j <= N; j++) {
                dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }

    let answer = 0;
    for (let i = 1; i <= N; i++) {
        if (dist[1][i] <= K) answer++;
    }
    return answer;
}