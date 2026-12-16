class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let low = 0 ;
        let high = Math.max(...piles);
        let bestTime = 0;

        while(low <= high){
            const mid = Math.floor((low + high) / 2);
            console.log(low, high)
            console.log(mid);
            if(this.hoursNeeded(piles, mid) <= h){
                bestTime = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return bestTime;
    }
    hoursNeeded(piles: number[], k: number): number{
        let total = 0;
        for(const pile of piles){
            total += Math.ceil(pile/k)
        }
        return total;
    }

}
