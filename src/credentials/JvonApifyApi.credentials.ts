export class JvonApifyApi {
  name = "jvonApifyApi";
  displayName = "Apify API (E-Commerce)";
  documentationUrl = "https://apify.com?fpr=jvon";
  properties = [
    {
      displayName: "Apify API Token",
      name: "apiToken",
      type: "string",
      typeOptions: { password: true },
      default: "",
      required: true,
      description: "API token from Apify Console -> Settings -> Integrations.",
    },
  ];
  authenticate = {
    type: "generic",
    properties: {
      headers: {
        Authorization: "=Bearer {{$credentials.apiToken}}",
      },
    },
  };
  test = {
    request: {
      baseURL: "https://api.apify.com/v2",
      url: "/users/me",
    },
  };
}
