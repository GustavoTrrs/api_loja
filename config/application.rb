require_relative "boot"

require "rails/all"

Bundler.require(*Rails.groups)

module LojaApi
  class Application < Rails::Application
    config.load_defaults 8.0
    config.autoload_lib(ignore: %w[assets tasks])
    config.api_only = true
    if Rails.env.development?
      config.middleware.insert_before 0, Rack::Cors do
        allow do
          origins 'http://localhost:3001' # Seu frontend React
          resource '*',
            headers: :any,
            methods: [:get, :post, :put, :patch, :delete, :options, :head],
            credentials: true
        end
      end
    end

    # Configuração para produção (substitua pelo seu domínio real)
    if Rails.env.production?
      config.middleware.insert_before 0, Rack::Cors do
        allow do
          origins 'https://seusite.com', 'https://www.seusite.com'
          resource '*',
            headers: :any,
            methods: [:get, :post, :put, :patch, :delete, :options, :head],
            credentials: true
        end
      end
    end
  end
end
