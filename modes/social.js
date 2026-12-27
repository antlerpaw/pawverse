// Pawverse friends + party system (local-first, no backend yet).
// Fortnite lobby parity: Solo shows ONLY the player on the podium.
// Squad/Platoon shows invited party members, empty invite slots, and -
// only with Fill on - matchmaking fill players. Friends can be added,
// accepted/declined, invited, joined and removed. State lives in the
// shared `pawverse` localStorage blob under S.social.
(function (root) {
  'use strict';
  var ROSTER = {
    debil:   { id: 'debil',   name: 'debil',   kind: 'deer',  icon: '🦌', presence: 'In Lobby',        level: 12 },
    pedal:   { id: 'pedal',   name: 'pedał',   kind: 'novel', icon: '📖', presence: 'In Game - Snake', level: 10 },
    osaka:   { id: 'osaka',   name: 'osaka',   kind: 'cloud', icon: '☁️', presence: 'In Lobby',        level: 11 },
    pengwius:{ id: 'pengwius',name: 'pengwius',kind: 'cloud', icon: '🐧', presence: 'Away',            level: 4 }
  };
  function seed() {
    return {
      friends: ['debil', 'osaka'],      // accepted friends
      requestsIn: ['pedal'],            // they asked us
      requestsOut: [],                  // we asked them
      party: [],                        // invited party member ids (not self)
      pendingParty: [],                 // invites sent, awaiting accept
      leader: 'cwel',
      ready: { cwel: true },
      custom: {}                        // id -> {name,icon,presence,level,kind}
    };
  }
  function ensure(S) {
    if (!S.social || !Array.isArray(S.social.friends)) S.social = seed();
    var s = S.social;
    s.requestsIn = s.requestsIn || []; s.requestsOut = s.requestsOut || [];
    s.party = s.party || []; s.pendingParty = s.pendingParty || [];
    s.ready = s.ready || { cwel: true }; s.custom = s.custom || {};
    s.leader = s.leader || 'cwel';
    return s;
  }
  function person(s, id) {
    if (id === 'cwel') return { id: 'cwel', name: 'cwel', kind: 'puppy', icon: '🐶', presence: 'In Lobby', level: 0 };
    return ROSTER[id] || s.custom[id] || { id: id, name: id, kind: 'cloud', icon: '🐾', presence: 'Online', level: 1 };
  }
  // Party capacity from the mode's PARTY / TEAM SIZE option.
  function capacity(partyVal) {
    if (partyVal === 'Squad' || partyVal === 'Platoon') return 4;
    if (partyVal === '2v2') return 2;
    if (partyVal === '3v3') return 3;
    return 1; // Solo, 1v1, anything else
  }
  function isSolo(partyVal) { return capacity(partyVal) === 1; }
  // Podium slots: [{id,kind,name,status,main,fill,empty}]
  // Solo -> exactly one slot (self). Squad -> self + party + fill/empty.
  function slots(s, partyVal, fill) {
    var cap = capacity(partyVal);
    var self = { id: 'cwel', kind: 'puppy', name: 'cwel', main: true,
      status: (s.leader === 'cwel' ? '👑 ' : '') + (s.ready.cwel ? 'Ready' : 'Not Ready') };
    if (cap === 1) return [self];
    var members = s.party.filter(function (id) { return s.friends.includes(id); }).slice(0, cap - 1);
    var rows = members.map(function (id) {
      var p = person(s, id);
      return { id: id, kind: p.kind, name: p.name, main: false,
        status: (s.leader === id ? '👑 ' : '') + (s.ready[id] ? 'Ready' : 'Not Ready') };
    });
    var taken = 1 + members.length;
    if (fill) {
      var pool = s.friends.filter(function (id) {
        return !members.includes(id) && person(s, id).presence !== 'Away';
      });
      for (var i = 0; taken < cap && i < pool.length; i++, taken++) {
        var f = person(s, pool[i]);
        rows.push({ id: f.id, kind: f.kind, name: f.name, main: false, fill: true, status: 'Fill · Not Ready' });
      }
    }
    while (taken < cap) { rows.push({ empty: true, name: '', kind: '', status: 'Invite' }); taken++; }
    // Self stands centre-left on the podium, party around (Fortnite lobby).
    rows.splice(cap > 2 ? 1 : 0, 0, self);
    return rows;
  }
  function addFriend(s, rawName) {
    var name = String(rawName || '').trim().slice(0, 24);
    if (!name || name.toLowerCase() === 'cwel') return null;
    var id = name.toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
    if (s.friends.includes(id) || s.requestsOut.includes(id)) return null;
    if (!ROSTER[id]) s.custom[id] = { id: id, name: name, kind: 'cloud', icon: '🐾', presence: 'Online', level: 1 };
    if (s.requestsIn.includes(id)) { acceptRequest(s, id); return id; }
    s.requestsOut.push(id);
    return id;
  }
  function acceptRequest(s, id) {
    s.requestsIn = s.requestsIn.filter(function (x) { return x !== id; });
    s.requestsOut = s.requestsOut.filter(function (x) { return x !== id; });
    if (!s.friends.includes(id)) s.friends.push(id);
  }
  function declineRequest(s, id) {
    s.requestsIn = s.requestsIn.filter(function (x) { return x !== id; });
  }
  function removeFriend(s, id) {
    s.friends = s.friends.filter(function (x) { return x !== id; });
    s.party = s.party.filter(function (x) { return x !== id; });
    s.pendingParty = s.pendingParty.filter(function (x) { return x !== id; });
    if (s.leader === id) s.leader = 'cwel';
    delete s.ready[id];
  }
  // Invite a friend to the party. Returns 'pending' | 'full' | 'already' | 'not-friend'.
  function invite(s, id, partyVal) {
    if (!s.friends.includes(id)) return 'not-friend';
    if (s.party.includes(id) || s.pendingParty.includes(id)) return 'already';
    if (1 + s.party.length + s.pendingParty.length >= capacity(partyVal)) return 'full';
    s.pendingParty.push(id);
    return 'pending';
  }
  function acceptInvite(s, id) {
    s.pendingParty = s.pendingParty.filter(function (x) { return x !== id; });
    if (s.friends.includes(id) && !s.party.includes(id)) { s.party.push(id); s.ready[id] = false; }
  }
  function cancelInvite(s, id) {
    s.pendingParty = s.pendingParty.filter(function (x) { return x !== id; });
  }
  function kick(s, id) {
    s.party = s.party.filter(function (x) { return x !== id; });
    delete s.ready[id];
  }
  // Join a friend's party: they lead, we follow. Solo modes must be
  // switched to Squad by the caller (Fortnite does the same).
  function joinParty(s, id) {
    if (!s.friends.includes(id)) return false;
    s.party = [id]; s.pendingParty = []; s.leader = id;
    s.ready = { cwel: false }; s.ready[id] = true;
    return true;
  }
  function leaveParty(s) {
    s.party = []; s.pendingParty = []; s.leader = 'cwel'; s.ready = { cwel: true };
  }
  function toggleReady(s) { s.ready.cwel = !s.ready.cwel; return s.ready.cwel; }
  function suggestions(s) {
    return Object.keys(ROSTER).filter(function (id) {
      return !s.friends.includes(id) && !s.requestsIn.includes(id) && !s.requestsOut.includes(id);
    });
  }
  var api = { ROSTER: ROSTER, seed: seed, ensure: ensure, person: person,
    capacity: capacity, isSolo: isSolo, slots: slots, addFriend: addFriend,
    acceptRequest: acceptRequest, declineRequest: declineRequest,
    removeFriend: removeFriend, invite: invite, acceptInvite: acceptInvite,
    cancelInvite: cancelInvite, kick: kick, joinParty: joinParty,
    leaveParty: leaveParty, toggleReady: toggleReady, suggestions: suggestions };
  root.PawSocial = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
