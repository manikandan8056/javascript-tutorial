// roblem 1: Audit transaction reconciliation

// Scenario

// Walmart receives transaction records from two different enterprise systems. You need to compare the records and identify:
// - Transactions missing from the target system.
// - Transactions with mismatched amounts.
// - Transactions that match correctly.

// Input:
const source = [
  { id: 101, amount: 500 },
  { id: 102, amount: 700 },
  { id: 103, amount: 300 },
  { id: 104, amount: 900 }
];

const target = [
  { id: 101, amount: 500 },
  { id: 102, amount: 750 },
  { id: 104, amount: 900 },
  { id: 105, amount: 200 }
];


// output:
// {
//   matched: [
//     { id: 101, amount: 500 },
//     { id: 104, amount: 900 }
//   ],
//   mismatched: [
//     {
//       id: 102,
//       sourceAmount: 700,
//       targetAmount: 750
//     }
//   ],
//   missing: [
//     { id: 103, amount: 300 }
//   ],
//   extra: [
//     { id: 105, amount: 200 }
//   ]
// }


// Your task:

// Implement:
// function reconcileTransactions(source, target) {
//   const matched = [];
//   const mismatched = [];
//   const missing = [];
//   const extra = [];
//     // return new Map(target.map(transaction => [transaction.id, transaction]));
//   const targetById = new Map(target.map(transaction => [transaction.id, transaction]));
//   const sourceIds = new Set();

//   for (const sourceTransaction of source) {
//     sourceIds.add(sourceTransaction.id);

//     const targetTransaction = targetById.get(sourceTransaction.id);

//     if (!targetTransaction) {
//       missing.push(sourceTransaction);
//     } else if (sourceTransaction.amount === targetTransaction.amount) {
//       matched.push(sourceTransaction);
//     } else {
//       mismatched.push({
//         id: sourceTransaction.id,
//         sourceAmount: sourceTransaction.amount,
//         targetAmount: targetTransaction.amount
//       });
//     }
//   }

//   for (const targetTransaction of target) {
//     if (!sourceIds.has(targetTransaction.id)) {
//       extra.push(targetTransaction);
//     }
//   }

//   return { matched, mismatched, missing, extra };
// }
function reconcileTransactions(source, target){
    const matched = [];
    const mismatched = [];
    const missing = [];
    const extra = [];
    let targetID = new Map(target.map(transection => [transection.id, transection]));
    let sourceID = new Set();
    for(let sourceTransaction of source){
        sourceID.add(sourceTransaction.id);
        let targetTransaction = targetID.get(sourceTransaction.id);
        if(!targetTransaction){
            missing.push(sourceTransaction)
        }
        else if(sourceTransaction.amount === targetTransaction.amount){
            matched.push(sourceTransaction)
        }
        else{
            mismatched.push({
                id:sourceTransaction.id,
                sourceAmount: sourceTransaction.amount,
                targetAmount: targetTransaction.amount
            })
        }
    }
    for(let targetTransaction of target){
        if(!sourceID.has(targetTransaction.id)){
            extra.push(targetTransaction)
        }
    }

    return { matched, mismatched, missing, extra };

}
  
console.log(reconcileTransactions(source, target))

// Requirements:
// - Do not mutate the input arrays.
// - Each transaction ID is unique within its own array.
// - Handle empty arrays.
// - Aim for O(n + m) time complexity.
// - Return all four categories.
// Test cases
// Test	Source	Target
// 1	[]	[]
// 2	One record	Same record
// 3	Two records	One missing
// 4	Same ID, different amounts	Mismatch
// 5	Empty source	Three target records
// 6	10,000 records	10,000 records