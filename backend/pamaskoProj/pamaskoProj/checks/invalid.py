class Invalid(ValueError):
    def __init__(self, message, **extra):
        super().__init__(message)
        self.extra = extra
