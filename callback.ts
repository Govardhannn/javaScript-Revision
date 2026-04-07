// Define the function type for the callback
type Callback = () => void;

function fun(x: number, fn: Callback): void {
    for (let i = 0; i < x; i++) {
        console.log(i);
    }
    fn();
}

// Call the function with a callback
fun(10, function exec(): void {
    console.log("I am executed also");
});
