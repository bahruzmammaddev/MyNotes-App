export const onRequest = ({ request, env }) => {
    return env.API.fetch(request)
}
