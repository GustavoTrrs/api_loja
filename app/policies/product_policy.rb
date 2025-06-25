class ProductPolicy < ApplicationPolicy
  class Scope < Scope
    def resolve
      if user&.admin?
        scope.all
      else
        scope.where(active: true) # Mostra apenas produtos ativos para não-admins
      end
    end
  end

  def show?
    true # Todos podem ver produtos
  end

  def create?
    user&.admin? # Apenas admins podem criar
  end

  def update?
    user&.admin? # Apenas admins podem atualizar
  end

  def destroy?
    user&.admin? # Apenas admins podem deletar
  end
end