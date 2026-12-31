var getGold = require('get_gold');
var buildThis = require('build_func');
var returnGold = require('return_gold');
var cachedTarget = require('cached_target');

module.exports = {
    run: function (creep)
    {
        if (creep.memory.twerking)
        {
            // keep building the same site until it is finished
            var return_loc1 = cachedTarget.get(creep, "targetId",
                (site) => site instanceof ConstructionSite,
                () => creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES));
            var return_loc3 = creep.room.controller;
            if (return_loc1 != null)
                buildThis.run(creep, return_loc1);
            else
                returnGold.run(creep, return_loc3);
        } else
        {
            getGold.run(creep);
        }
    }
};
