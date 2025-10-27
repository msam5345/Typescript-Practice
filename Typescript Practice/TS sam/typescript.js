// interface Users {
//     username: string,
//     email: string,
//     age: number,
//     phoneNumber: number
// }
// const arif : Users = {
//     username: "Arif",
//     email: "arif@gmail.com",
//     age: 40,
//     phoneNumber: 923240883494
// }
// console.log(arif)
// class toyota {
//     namme: string 
//     constructor(carName:string)
//     {
//         this.namme = carName
//     }
// }
//  let corolla = new toyota("GLI")
//  interface BankAccount {
//     accountHolder: string
//     accountNumber: number
//     accountEmail: string
//     accountPin: number
//     accountBalance: number
//     deposit(amount:number): void;
//  }
//  class JSBank implements BankAccount {
//     accountHolder: string
//     accountNumber: number
//     accountBalance: number
//     accountEmail: string
//     accountPin: number
//  constructor(accountHolder: string,  accountNumber: number, accountBalance: number, accountEmail: string, accountPin: number)
//  {
//     this.accountBalance = accountBalance
//     this.accountNumber = accountNumber
//     this.accountEmail = accountEmail
//     this.accountPin = accountPin
//     this.accountHolder = accountHolder
//  }
//     deposit(amount :number): void {
//         this.accountBalance += amount;
//     }
//     withdraw(amount :number)
//     {
//         this.accountBalance -= amount;
//     }
// }
// let hinaAccount = new JSBank('hina Arif' ,938493094,20000,'hina@gmail.com',3333)
// hinaAccount.deposit(50000)
// hinaAccount.withdraw(30000)
// console.log(hinaAccount);
var BankAccount = /** @class */ (function () {
    function BankAccount(aH, aN, aE, aP, aB) {
        this.fazool = 'fazool';
        this.accountHolder = aH;
        this.accountNumber = aN;
        this.accountEmail = aE;
        this.accountPin = aP;
        this.accountBalance = aB;
    }
    Object.defineProperty(BankAccount.prototype, "getPin", {
        get: function () {
            return this.accountPin;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(BankAccount.prototype, "setPin", {
        set: function (newPinCode) {
            if (newPinCode.toString().length == 4) {
                this.accountPin = newPinCode;
            }
            else {
                this.accountPin = this.accountPin;
            }
        },
        enumerable: false,
        configurable: true
    });
    BankAccount.prototype.deposit = function (amount) {
        this.accountBalance += amount;
    };
    return BankAccount;
}());
var amirAccount = new BankAccount('Amir Arif', 7278090645321, 'amir@gmail.com', 3233, 45000);
console.log(amirAccount);
amirAccount.accountHolder = 'Amir Alvi';
// amirAccount.accountPin = 787878787
amirAccount.setPin = 9000;
console.log(amirAccount.getPin);
// class MeezanBank extends BankAccount
// {
// //     deposit(amount: number): void {
// //         this.accountBalance
// //     }
//  }
//  amirAccount
// const zahidAccount = new MeezanBank('Zahid Ashraf',78789787678,'zahid@gmail.com',8989,40000)
// // zahidAccount.deposit(10000)
// // zahidAccount
// console.log(zahidAccount)
