var moveTo = require('move_to');

module.exports = {
    run: function(creep, room)
    {
        //console.log(creep.pos.roomName);
        //console.log(room);
        moveTo.run(creep, new RoomPosition(33, 27, room));
        
        if (creep.pos.roomName != room)
        {
            creep.memory.rightRoom = false;
        } else 
        {
            creep.memory.rightRoom = true;
        }
    }
};