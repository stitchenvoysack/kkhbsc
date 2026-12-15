# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import octobot_flow.repositories.exchange.positions_repository as positions_repository_import
import octobot_trading.exchanges.util.exchange_data as exchange_data_import


class SimulatedPositionsRepository(positions_repository_import.PositionsRepository):

    async def fetch_positions(self, symbols: list[str]) -> list[exchange_data_import.PositionDetails]:
        return []
