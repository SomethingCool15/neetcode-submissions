class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */
    shipWithinDays(weights: number[], days: number): number {
        let low = Math.max(...weights);
        let high = weights.reduce((sum, weight) => sum + weight, 0);
        let leastDays = 1;
        while(low <= high){
            const mid = Math.floor((low + high) / 2);
            if(this.daysRequired(weights, mid) <= days){
                leastDays = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return leastDays;
    }

    daysRequired(weights: number[], capacity: number){
        let total = 0;
        let days = 1;
        for(const weight of weights){
            if(total + weight > capacity){
                days++;
                total = weight;
            } else {
                total += weight;
            }
        }
        return days;
    }
}
