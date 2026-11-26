# PTCG Collection

Collection Pokémon TCG : cartes, classeurs, Pokédex, ventes et achats.
Servie par le DrömNAS sur `ptcg.dromnas.win` (Caddy, base `ptcg`, schéma `v2`,
PostgREST `ptcg-api`, photos par FileBrowser `ptcg-nas` sous `/nas`).

- `app/` : le site, sans build, sur le kit commun (`/_shared/`)
- `db/v2/` : le schéma, dans l'ordre des numéros
- `jobs/` : tâches de nuit (voir `jobs/README.md`)

Mise à jour sur le NAS : `cd /volume1/docker/repos/ptcg && git pull`.
