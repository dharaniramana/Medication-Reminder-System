app.post("/infant", (req, res) => {
    const { vaccineDate, vaccineName, medicineName, days, slots } = req.body;
    var user, id, Time1, hrs1, mins1, Time2, hrs2, mins2, Time3, hrs3, mins3, Time4, hrs4, mins4

    let formvalues = req.body;
    let olen = Object.keys(req.body).length
    console.log(req.body)
    console.log(olen)
    
    if (olen === 6) {
        const t1 = formvalues.slot1
        console.log(t1)
        user = new Infant({ userid: userid, vaccineName: vaccineName, vaccineDate: vaccineDate, medicineName: medicineName, days: days, slots: slots, time1: t1 });
        id = user.userid;
        Time1 = user.time1;
        console.log(Time1)
        hrs1 = Time1.slice(0, 2)
        mins1 = Time1.slice(3)
        console.log(`notification 1 at time ${hrs1}hours and ${mins1}minutes`)
    }});