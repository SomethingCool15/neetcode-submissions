class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let left = 0;
        let best = 0;
        const myMap = new Map();
        for (let right = 0; right < s.length; right++) {
            myMap.set(s[right], (myMap.get(s[right]) ?? 0) + 1);
            while((right - left + 1) - Math.max(...myMap.values()) > k){
                myMap.set(s[left], (myMap.get(s[left]) ?? 0) - 1);
                left++
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
