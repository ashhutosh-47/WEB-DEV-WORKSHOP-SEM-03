const promise1 = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve({
            id: 124589,
            username: "divyanshdigari"
        });
    } else {
        reject(new Error("Data not fetched"));
    }
});

const promise2 = new Promise((resolve, reject) => {
    resolve({
        id: 102,
        username: "ashutosh"
    });
});

Promise.all([promise1, promise2])
    .then((response) => {
        console.log(response);
    })
    .catch((error) => {
        console.log(error);
    });