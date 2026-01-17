var twoSum = function(nums, target) {
    const map = Object.create(null); // Null prototype object - fastest possible object
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map[complement] !== undefined) {
            return [map[complement], i];
        }
        
        map[nums[i]] = i;
    }
    
    return [];
};

const nums = [2, 7, 11, 15, 3, 6, 4, 8, 10, 5, 9,    1, 39, 3, 12, 14, 18, 20, 22, 24];
const target = 26;

const result = twoSum(nums, target);
console.log(result);
