var moveTo = require('move_to');

module.exports = {
    run: function(creep, return_loc)
    {
        if (creep.transfer(return_loc, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE)
            moveTo.run(creep, return_loc);

        if (creep.store[RESOURCE_ENERGY] == 0)
        {
            creep.memory.twerking = false;
            delete creep.memory.targetId;
        }
    }
};
