Function.prototype.myBind = function(context) {
    if (typeof this !== "function") {
        throw new TypeError("myBind must be called on a function");
    }

    var original = this;

    var bindArgs = Array.prototype.slice.call(arguments, 1);

    function bound() {

        var callArgs = Array.prototype.slice.call(arguments);

        var thisArg = (this instanceof bound) ? this : context;

        return original.apply(thisArg, bindArgs.concat(callArgs));
    }

    function NOP() {}
    NOP.prototype = original.prototype;
    bound.prototype = new NOP();

    return bound;
};



function greet(greeting, punctuation) {
    return greeting + ", " + this.name + (punctuation || "!");
}

var person = { name: "world" };

var sayHello = greet.myBind(person, "hello1");
console.log(sayHello());


var sayHiExcl = greet.myBind(person, "helli2");
console.log(sayHiExcl());

// Поведение при использовании как конструктор
function Person(name) {
    this.name = name;
}
Person.prototype.say = function() { return "hello3 " + this.name; };

var BoundPerson = Person.myBind({ignored: true});
var p = new BoundPerson("world");
console.log(p.say());
console.log(p instanceof Person);

