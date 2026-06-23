function showDetails(id: number, name: string, email?: string) {
    console.log("ID:", id, "Name: ", name);
    if (email != undefined) {
        console.log("Email: ", email);
    }
}
showDetails(1, "rishwanth");
showDetails(2, "Adhishwar", "GOD@gmail.com");