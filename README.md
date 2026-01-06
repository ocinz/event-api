### How to run this project

1. Install the dependencies:

```
pnpm install
```

2. Create .env file and fill it with env variables as in the .env.example file.

3. Run the project:

```
pnpm run dev
```

4. Open this in your api testing client.

```
http://localhost:3000
```

5. or go to rest client file in corresponding module.

### Attention

- if it's doesnt work, please run:

```
pnpm approve-builds
```

- prisma.schema slightly different from the tutorial, i use "onDelete: Cascade" to prevent errors when deleting Event that have Participant.
- no need to migrate the database as we are using SQLite.
