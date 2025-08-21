/*
Beverage
Define a Beverage class with properties name, ounces, container, and isCold.
isCold should always be false at instantiation of an object.
container should be optional and default to "bottle".

Add a describe() method that prints a statement using the values stored in the object's other properties. 
The statement should read differently depending on whether the beverage is cold or not.

Add a refrigerate() method outside the constructor that changes the value of isCold and prints a notification.

Instantiate at least 3 different kinds of beverages with unique properties.

Use the describe() method to print descriptions of each beverage.

Use the refrigerate() method on one of the beverages, then call describe()  again.
*/

class Beverage
{
    constructor(name, ounces, container = "bottle")
    {
        this.name = name;
        this.ounces = ounces;
        this.container = container;
        this.isCold = false;
    }

    describe()
    {
        if (this.isCold === true)
        {
            console.log(`The ice cold beverage of your dreams is ${this.name} and has exactly ${this.ounces} ounces of deliciousness and is delivered in a ${this.container}.`);
        }
        else
        {
            console.log(`The warm beverage of your dreams is ${this.name} and has exactly ${this.ounces} ounces of deliciousness and is delivered in a ${this.container}.`);
        }
    }

    refrigerate()
    {
        this.isCold = !this.isCold;
        console.log(`isCold is now ${this.isCold}`);
    }   

}

let icedTea = new Beverage("iced tea", 12, "can");
icedTea.describe();

let coffee = new Beverage("coffee", 16, "mug");
coffee.describe();
coffee.refrigerate();
coffee.describe();
coffee.refrigerate();
coffee.describe();

let lemonade = new Beverage("lemonade", 8);
lemonade.describe();



