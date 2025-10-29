// ATM Machine


let atmAmount = 50000;

let pin = 12345;

let userEnter = +prompt("Enter your PIN");
if(userEnter==pin){
    let action = +prompt("Do you Want to Withdraw Money? Enter 1 \nOr Want to Check Amount in your account? Enter 2");
    if(action == 1){
        withdrawalAmount = +prompt("Enter amount of money you want to withdraw");
        if(withdrawalAmount < atmAmount){
            atmAmount = atmAmount - withdrawalAmount;
            document.writeln("<br>Amount left after Withdrawal is ",atmAmount);
        }else if (withdrawalAmount > atmAmount){
            document.writeln("<br>You dont have sufficient amount in your account");
        }
    }else if(action ==2){
        document.writeln("<br>Your Balance is ",atmAmount);
    }else{
        document.writeln("<br>Please Choose given Options");
    }
}else if(userEnter==""){
    document.writeln("<br>First Enter your PIN");
}else{
    document.writeln("<br>Incorrect PIN");
}