function calculateCalories(time, vid) {
    if(time < 0 || vid < 0){
        throw new Error("Time and vid must be positive integer");
    }

    switch(vid) {
        case 'run':
            return 10 * time;
            break;
        case 'swim':
            return 20 * time;
        case 'jump':
            return 15 * time;
    }

}

module.exports = {calculateCalories};