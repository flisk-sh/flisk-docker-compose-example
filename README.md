# Flisk Docker Compose example

Run [Flisk CLI](https://github.com/flisk-sh/flisk-cli) from Docker Compose without installing the binary on your host.

## Quick start

```sh
docker compose run --rm flisk flisk --version
docker compose run --rm flisk flisk project --yes
printf "\n" | docker compose run --rm -T flisk flisk resource database --type backend --stack pre-alpha --path services/pre-alpha/database
printf "\n" | docker compose run --rm -T flisk flisk resource api --type backend --stack pre-alpha --path services/pre-alpha/api
docker compose run --rm flisk flisk project --check
```

The working directory is mounted into the container at `/workspace`, so generated files appear in this repo. The container runs as root, so on Linux run `sudo chown -R "$USER" .` after `flisk project --yes` to make the generated `.env` readable by `docker compose` on the host.

## Add a dependency

Complete the Quick start first. It creates the API and database resources in the mounted workspace.
Flisk uses the API manifest's `dependsOn` list to include the database when the API is selected.

```sh
docker compose run --rm -T flisk node scripts/add-api-dependency.mjs
docker compose run --rm flisk flisk project --check
docker compose run --rm -T flisk flisk up --only api --dry-run --json
```

The script adds `database` to `services/pre-alpha/api/service.json` and keeps any existing dependencies. The dry run lists `database` in
`data.declaredDependencies`; it never starts either resource.

```json
{
  "dependsOn": ["database"]
}
```

## Start a stack

Install Tilt on the host if you want to run the generated stack directly:

```sh
flisk up pre-alpha
```

For container-only smoke testing, validate the generated project instead:

```sh
docker compose run --rm flisk flisk project --check
```

---

⭐ **Using Flisk?** [Star flisk](https://github.com/flisk-sh/flisk-cli) so other developers can find it.

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and verification.
