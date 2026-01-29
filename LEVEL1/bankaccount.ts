class BankAccount{
    private balance:number;
    public accountholder:string;
    readonly accountnumber:number;
    
    constructor(balance:number , accountholder:string , accountnumber:number ){
        this.balance = balance;
        this.accountholder = accountholder;
        this.accountnumber = accountnumber;

    }

    deposit(amount:number):void{

        if(amount > 0){
                this.balance =  this.balance  +  amount;
        }
        else{
            console.log("invalid balance");
        }
     
    }

    withdraw(amount:number) :void{
        if(  amount >0 && this.balance >= amount){
            this.balance -= amount; 
        }
    }

    getbalance():number{
        return this.balance;
    }

}


const myaccount = new BankAccount(1000 , "ch" , 7493749);

myaccount.deposit(1000);
console.log(myaccount.getbalance());
