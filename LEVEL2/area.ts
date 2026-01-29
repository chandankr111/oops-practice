// 1. Base Class
class Shape {
    getArea(): number {
        return 0;
    }
}


class Circle extends Shape {
    radius: number;

    constructor(radius: number) {
        super(); 
        this.radius = radius;
    }

   
    getArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}


class Rectangle extends Shape {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        super();
        this.width = width;
        this.height = height;
    }

    // Override the parent method
    getArea(): number {
        return this.width * this.height;
    }
}


const shapes: Shape[] = [
    new Circle(5),          
    new Rectangle(4, 6),    
    new Circle(2)           
];


shapes.forEach((shape) => {
    console.log(`Area: ${shape.getArea().toFixed(2)}`);
});