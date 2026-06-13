import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovGoawrdApi implements ICredentialType {
        name = 'N8nDevApisetuGovGoawrdApi';

        displayName = 'Apisetu Gov Goawrd API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovGoawrd/apisetu-gov-goawrd.svg', dark: 'file:../nodes/ApisetuGovGoawrd/apisetu-gov-goawrd.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/goawrd/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/goawrd/v3',
                        description: 'The base URL of your Apisetu Gov Goawrd API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
