class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let best = 0;
        best = nums[0];
        for(const i of nums){
            best = Math.min(i, best);
        }
        return best;
    }
}
