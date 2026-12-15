# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
class ScriptedLibraryError(Exception):
    pass


class InvalidBacktestingDataError(ScriptedLibraryError):
    pass


class MissingReadOnlyExchangeCredentialsError(ScriptedLibraryError):
    pass


class InvalidProfileError(ScriptedLibraryError):
    pass


class InvalidTentacleProfileError(InvalidProfileError):
    pass
