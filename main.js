var creepyControl = require('creepy_controller');
var towerControl = require('tower_controller');
//const profiler = require('screeps-profiler');

// how often (in ticks) to look for newly built towers
var TOWER_SEARCH_INTERVAL = 50;

// This line monkey patches the global prototypes.
/*profiler.enable();
module.exports.loop = function() {
  profiler.wrap(function() {
    // Main.js logic should go here.
    creepyControl.run(Game.spawns.SPAWNY);
  });
}
*/

/*
output for 3 ticks using: Game.profiler.profile(3); in console
calls		time		avg		function
6		1.3		0.218		Creep.harvest
8		0.8		0.094		RoomPosition.findClosestByPath
2		0.6		0.289		Creep.transfer
2		0.5		0.262		Creep.upgradeController
2		0.5		0.254		Creep.build
16		0.1		0.005		RoomPosition.isEqualTo
22		0.0		0.002		RoomPosition.isNearTo
8		0.0		0.006		Room.find
4		0.0		0.005		RoomPosition.inRangeTo
0		0.0		NaN		(tick)
Avg: 8.95	Total: 26.86	Ticks: 3
*/

module.exports.loop = function () 
{
    // first spawn we own, whatever it is called
    var spawn = Object.values(Game.spawns)[0];
    if (!spawn) return;

    //run creep manager
    creepyControl.run(spawn);

    // forget creeps that have died, otherwise Memory grows forever and costs CPU to parse every tick
    for (var name in Memory.creeps) {
        if (!Game.creeps[name])
            delete Memory.creeps[name];
    }

    // look the towers up by id, and only search the room for them every so often
    if (!Memory.towerIds || Game.time % TOWER_SEARCH_INTERVAL == 0) {
        Memory.towerIds = spawn.room.find(FIND_MY_STRUCTURES, {
            filter: (structure) => structure.structureType == STRUCTURE_TOWER
        }).map((tower) => tower.id);
    }

    // run tower control
    for (var i = 0; i < Memory.towerIds.length; i++) {
        var tower = Game.getObjectById(Memory.towerIds[i]);
        if (tower)
            towerControl.run(tower, spawn);
    }
};
