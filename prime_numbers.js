/**
 * Implement the solution in this function
 *
 * @param {number} n Examine this number
 * @returns {boolean} True if n is prime and false otherwise
 */
function isPrime (n) {
    if(n===1){
        return false;
    }
    if(n==2){
        return true;
    }
    if(n%2===0){
        return false;
    }
    let i;
    i=3;
    while(i*i<=n){
        if(n%i===0){
            return false;
        }
        i=i+2;
        
    }
    return true;
}

console.log("isprime(n)");