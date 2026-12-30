1. Parent to child communication: @api
accountChild.html
<template>
    <p>{recordId}</p>
    <p>{accountName}</p>
</template>

accountChild.js
import { LightningElement, api } from 'lwc';
export default class AccountChild extends LightningElement {
    @api recordId;
    @api accountName;
}

accountParent.html
<template>
    <c-account-child record-id={accountId} account-name={accountName}></c-account-child>
</template>

accountParent.js
import { LightningElement } from 'lwc';
export default class AccountParent extends LightningElement {
    accountId = '001XXXXXXXXXXXXXXX';
    accountName = 'Example Account';  
}

2. Parent calling a Child Method

Child:

export default class AccountChild extends LightningElement{
    @api
    refreshDetails(){
        console.log("Refreshing account");
    }
}

Parent:
handleRefresh(){
    this.template.querySelector('c-account-child').refreshDetails();
}


3. Wire Service: @wire
export default class AccountDetails extends LightningElement {
    @wire(getRecords)
    accounts;
}

<template>
    <template for:each={accounts.data} for:item="acc">
        <p key={acc.id}>{acc.name}</p>
    </template>
</template>


4. Imperative apex

A. promise: represents the eventual result of an asynchrnonous operation.

export default class AccountDetails extends LightningElement {
    accounts;

    handleClick(){
        getAccounts()
        .then(result=>{
            this.accounts=result;
        })
        .catch(error=>{
            console.log(error);
        })
        .finally(()=>{
                console.log("Promise completed");
        });
    }
}

B. async/await: cleaner syntax for handling asynchronous operations.
export default class AccountDetails extends LightningElement{
    accounts;

    async handleClick(){
        try{
            const result=await getAccounts();
            this.accounts=result;
        }catch(error){
            console.log(error);
        }
    }
}