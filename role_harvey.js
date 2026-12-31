var getGold = require('get_gold');
var returnGold = require('return_gold');
var cachedTarget = require('cached_target');

module.exports = {
    run: function(creep, spawn)
    {
        if (creep.memory.twerking)
        {
            var return_loc1 = spawn;
            // keep filling the same extension until it is full
            var return_loc2 = cachedTarget.get(creep, "targetId",
                (s) => s.structureType == STRUCTURE_EXTENSION && s.store.getFreeCapacity(RESOURCE_ENERGY) > 0,
                () => creep.pos.findClosestByPath(FIND_STRUCTURES, {
                    filter: (s) => s.structureType == STRUCTURE_EXTENSION && s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
                }));
            var return_loc3 = creep.room.controller;

            if (return_loc2 != null)
                returnGold.run(creep, return_loc2);
            else if (return_loc1.energy < 300)
                returnGold.run(creep, return_loc1);
            else
                returnGold.run(creep, return_loc3);
        } else
        {
            getGold.run(creep);
        }
    }
};
